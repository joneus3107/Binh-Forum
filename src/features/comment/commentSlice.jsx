import { createSlice } from "@reduxjs/toolkit";

const initialStates = {
	isLoading: false,
	error: null,
	commentById: [],
	currentCommentByPost: []
}

const commentSlice = createSlice({
	name: 'comments'.
	initialStates,
	reducers: {}
})

export default commentSlice