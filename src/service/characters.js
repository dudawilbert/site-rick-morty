import { https } from '@/service/api.js'
let url = 'character'
export const getCharacters = async (params) => 
    https.get(`${url}?page=${params}`)