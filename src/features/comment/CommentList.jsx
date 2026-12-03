import { Stack } from '@mui/material'
import CommentCard from './CommentCard'

function CommentList({ postId }) {
	return (
		<Stack spacing={2}>
			<CommentCard/>
			<CommentCard/>
		</Stack>
	)
}

export default CommentList
