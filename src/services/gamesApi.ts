import axios from "axios";

const GAMES_API_URL =
    "https://free-to-play-games-database.p.rapidapi.com/api/games";

export async function getGamesByCategory(category: string) {
    const { data } = await axios.get(GAMES_API_URL, {
        params: { category },
        headers: {
            "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
            "X-RapidAPI-Host": import.meta.env.VITE_RAPIDAPI_HOST,
        },
    });

    return data;
}
