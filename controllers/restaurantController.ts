import db from '../models/index.js'
import crypto from 'crypto'
import { searchNearbyRestaurants, getPhotoUri } from '../utils/places.js'
import type { NextFunction, Request, Response } from 'express'

const Restaurant = db.Restaurant

const restaurantController = {
    getRecord: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = req.user!.id
            const restaurants = await Restaurant.findAll({
                where: {
                    userId
                },
                raw: true,
                order: [['createdAt', 'DESC']]
            })
            return res.json({ status: 'success', message: 'record get successfully', restaurants })
        } catch (error) {
            next(error)
        }
    },
    deleteRecord: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { restaurantId } = req.params
            const restaurant = await Restaurant.findByPk(restaurantId)

            if(!restaurant) return res.status(404).json({ status: 'error', message: 'Restaurant doens\'t exist.' })
            if(restaurant.dataValues.userId !== req.user!.id) return res.status(403).json({ status: 'error', message: 'Forbidden' })

            await restaurant.destroy()
            return res.json({ status: 'success', message: 'Restaurant deleted successfully.' })
        } catch (error) {
            next(error)
        }
    },
    drawRandomRestaurant: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const places = await searchNearbyRestaurants(req.body)
            const currentOpeningRestaurants = places === undefined ? [] : places.filter(p => p.openNow === true)
            
            if(!currentOpeningRestaurants.length) {
                return res.status(200).json({
                    status: 'success',
                    restaurant: null
                })
            }

            const restaurant = currentOpeningRestaurants[crypto.randomInt(0, currentOpeningRestaurants.length)]!
    
            const photoResponse = await getPhotoUri(restaurant.photo)
            const photo = photoResponse?.photoUri ?? ''
            const {
                location: { latitude: lat, longitude: lng },
                name,
                phone,
                addr,
                rating
            } = restaurant

            const responseObject = {
                lat,
                lng,
                name,
                phone,
                addr,
                rating,
                photo
            }

            // create restaurant record
            await Restaurant.create({
                name, phone, address: addr, userId: req.user!.id
            })

            return res.status(200).json({
                status: 'success',
                restaurant: responseObject
            })
        } catch (error) {
            next(error)
        }
    }
}

export default restaurantController
