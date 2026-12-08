import { Stack } from '@mui/material'
import CommentCard from './CommentCard'

function CommentList({ comments = [] }) {

	if(!comments.length) return
	const sortedComments = comments.toReversed()

	return (
		<Stack spacing={2}>
			{sortedComments.map(comment => <CommentCard key={comment.id} comment={comment}/>)}
		</Stack>
	)
}

export default CommentList
