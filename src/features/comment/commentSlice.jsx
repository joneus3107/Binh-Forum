import { createSlice, createAsyncThunk, nanoid } from "@reduxjs/toolkit";
import apiService from "../../app/apiService";

const initialStates = {
	pendingPostIds: [],
	error: null,
	commentById: [],
	currentCommentByPost: []
}

const getErrorMessage = (error) => {
	const data = error.response?.data
	return (typeof data === "string" ? data : null) || error.message
}


export const createComment = createAsyncThunk('comments/createComment', async ({ postId, user, content, createdAt}, { rejectWithValue }) => {
	try {
		const response = await apiService.post('/comments', {
			"id": `cmt-${nanoid()}`,
			postId,
			user,
			content,
			createdAt
		})

		return {
			postId,
			comment: response.data
		}
	} catch (error) {
		return rejectWithValue(getErrorMessage(error))
	}
})

const commentSlice = createSlice({
	name: 'comments',
	initialStates,
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(createComment.pending, (state, action) => {
			state.pendingPostIds.push(action.payload.postId)
			state.error = null
		})
		builder.addCase(createComment.fulfilled, (state, action) => {
			const commentId = action.payload.id
			state.pendingPostIds = state.pendingPostIds.filter(c => c.id !== commentId)
		})
		builder.addCase(createComment.rejected, (state, action) => {
			const index = state.pendingPostIds.indexOf(action.payload.id)
			if (index !== -1) state.pendingPostIds.splice(index, 1)
			state.error = action.payload ?? action.error.message
		})
	}
})

export default commentSlice