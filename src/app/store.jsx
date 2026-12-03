import { configureStore } from "@reduxjs/toolkit"
import userReducer from "../features/user/userSlice"
import friendReducer from "../features/friend/friendSlice"
import postReducer from "../features/post/postSlice"
import likeReducer from "../features/like/likeSlice"

const rootReducers = {
	user: userReducer,
	friend: friendReducer,
	post: postReducer,
	like: likeReducer,
}

const store = configureStore({
	reducer: rootReducers
})

export default store