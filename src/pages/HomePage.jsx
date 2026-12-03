import { Container, Stack } from '@mui/material'
import useAuth from '../hooks/useAuth'
import PostForm from '../features/post/PostForm'
import PostList from '../features/post/PostList'

function HomePage() {
	const { user } = useAuth()

	return (
		<Container maxWidth="md">
			<Stack spacing={2}>
				<PostForm/>
				<PostList userId={user.id} />
			</Stack>
		</Container>
	)
}

export default HomePage
