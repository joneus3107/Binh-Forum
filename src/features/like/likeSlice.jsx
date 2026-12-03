import { createSlice, createAsyncThunk, isAnyOf } from "@reduxjs/toolkit";
import apiService from "../../app/apiService";

const initialState = {
	pendingPostIds: [],
	error: null
}

const getErrorMessage = (error) => {
	const data = error.response?.data
	return (typeof data === "string" ? data : null) || error.message
}

export const likePost = createAsyncThunk("likes/likePost",
	async ({postId, userId}, { rejectWithValue }) => {
		try {
			const response = await apiService.post("/likes", {
				"id": `${postId}-${userId}`,
				postId,
				userId
			})

			return { postId, like: response.data }
		} catch (error) {
			return rejectWithValue(getErrorMessage(error))
		}
	}
)

export const unlikePost = createAsyncThunk("likes/unlikePost",
	async ({ postId, userId }, { rejectWithValue }) => {
		try {
			await apiService.delete(`/likes/${postId}-${userId}`)

			return { postId, userId }
		} catch (error) {
			return rejectWithValue(getErrorMessage(error))
		}
	}
)

const likeSlice = createSlice({
	name: 'likes',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addMatcher(isAnyOf(likePost.pending, unlikePost.pending), (state, action) => {
				state.pendingPostIds.push(action.meta.arg.postId)
				state.error = null
			})
			.addMatcher(isAnyOf(likePost.fulfilled, unlikePost.fulfilled), (state, action) => {
				const index = state.pendingPostIds.indexOf(action.meta.arg.postId)
				if (index !== -1) state.pendingPostIds.splice(index, 1)
			})
			.addMatcher(isAnyOf(likePost.rejected, unlikePost.rejected), (state, action) => {
				const index = state.pendingPostIds.indexOf(action.meta.arg.postId)
				if (index !== -1) state.pendingPostIds.splice(index, 1)
				state.error = action.payload ?? action.error.message
			})
	}
})

export default likeSlice.reducer