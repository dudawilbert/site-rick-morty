import { https } from '@/service/api.js'
let url = 'location'
export const getLocations = async () => 
    https.get(`${url}`)



