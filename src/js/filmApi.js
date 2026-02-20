import axios from "axios";

const API_KEY = "7560b183";
const BASE_URL = "https://www.omdbapi.com/";


export function getImagesByQuery(query) {
    const params =  {
        apikey: API_KEY,
        s: query
    }
   return axios(BASE_URL, { params })
        .then(res => {
            return res.data.Search
        })

}