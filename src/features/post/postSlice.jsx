import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import apiService from "../../app/apiService"
import { uploadImage } from "../../utils/cloundinary"
import { POST_LIMIT } from "../../constants/post"
import { likePost, unlikePost } from "../like/likeSlice"
import { createComment } from "../comment/commentSlice"

const initialState = {
	isLoading: false,
	error: null,
	postsById: {},
	currentPagePosts: [],
	page: 1,
	total: 0,
}

export const createPost = createAsyncThunk("post/createPost", 
	async({user, content, image, createdAt}, { rejectWithValue }) => {
		try {
			const { id, name, avatarUrl } = user
			const imageUrl = image ? await uploadImage(image) : null

			const response = await apiService.post("/posts", {
				userId: id,
				content,
				image: imageUrl,
				createdAt
			})

			return {...response.data, user: { name, avatarUrl }}
		} catch (error) {
			const data = error.response?.data
			const message =
				data?.error?.message ||  // lỗi từ Cloudinary
				(typeof data === "string" ? data : null) || // lỗi từ json-server-auth
				error.message

			return rejectWithValue(message)
		}
	}
)

export const getPostList = createAsyncThunk("post/getPostList",
	async ({ id, page = 1, limit = POST_LIMIT, profileOnly = true }, { rejectWithValue }) => {
		try {
			if(!profileOnly) throw new Error('Chức năng đang xây dựng')

			const params = {
				userId: id,
				_page: page,
				_limit: limit,
				_sort: "createdAt",
				_order: "desc",
				_expand: "user",
				_embed: ["likes", "comments"]
			}

			const response = await apiService.get("/posts", { params })

			return {
				posts: response.data,
				total: Number(response.headers["x-total-count"]),
				page,
			}
		} catch (error) {
			const data = error.response?.data
			const message = (typeof data === "string" ? data : null) || error.message
			return rejectWithValue(message)
		}
	}
)

const postSlice = createSlice({
	name: 'post',
	initialState,
	reducers: {
		resetPostsList(state) {
			state.error = null
			state.postsById = {}
			state.currentPagePosts= []
			state.page= 1
			state.total= 0
		}
	},
	extraReducers: (builder) => {
		builder
			// Create Post
			.addCase(createPost.pending, (state) => {
				state.isLoading = true
				state.error = null
			})
			.addCase(createPost.fulfilled, (state, action) => {
				state.isLoading = false
				state.error = null
				state.postsById[action.payload.id] = action.payload
				state.currentPagePosts.unshift(action.payload.id)
				state.currentPagePosts.pop()
				state.total += 1
			})
			.addCase(createPost.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.payload ?? action.error.message
			})
			// Get Posts List
			.addCase(getPostList.pending, (state) => {
				state.isLoading = true
				state.error = null
			})
			.addCase(getPostList.fulfilled, (state, action) => {
				const { posts, total, page } = action.payload
				state.isLoading = false
				state.error = null
				state.total = total
				state.page = page

				posts.forEach(post => {
					state.postsById[post.id] = post
					if(!state.currentPagePosts.includes(post.id)) {
						state.currentPagePosts.push(post.id)
					}
				})
			})
			.addCase(getPostList.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.payload ?? action.error.message
			})
			// Like actions
			.addCase(likePost.fulfilled, (state, action) => {
				const { postId, like } = action.payload
				const post = state.postsById[postId]
				if (!post) return

				post.likes ??= []
				if (!post.likes.some((l) => l.id === like.id)) post.likes.push(like)
			})
		.addCase(unlikePost.fulfilled, (state, action) => {
			const { postId, userId } = action.payload
			const likeId = `${postId}-${userId}`
			const post = state.postsById[postId]
			if (!post) return
			
			post.likes = (post.likes ?? []).filter((l) => l.id !== likeId)
		})
		.addCase(createComment.fulfilled, (state, action) => {
			const { postId, comment } = action.payload
			const post = state.postsById[postId]
			if (!post) return

			post.comments ??= []
			if (!post.comments.some((l) => l.id === comment.id)) post.comments.push(comment)
		})
	}
})

export const { resetPostsList } = postSlice.actions
export default postSlice.reducer