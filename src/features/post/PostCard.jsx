import { Card, CardHeader, CardMedia, CardActions, Avatar, IconButton, CardContent, Typography, Dialog, Box, CardActionArea, Collapse, Stack } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import CommentIcon from '@mui/icons-material/Comment';
import { red } from '@mui/material/colors';
import { useState } from 'react';
import useIsOwner from '../../hooks/useIsOwner';
import { fPostDate } from '../../utils/formatTime';
import CommentList from '../comment/CommentList';
import CommentForm from '../comment/CommentForm';
import { isLiked } from '../../utils/like';
import useAuth from '../../hooks/useAuth';
import { useDispatch, useSelector } from "react-redux"
import { likePost, unlikePost } from '../like/likeSlice';

function PostCard({ data }) {
	const { user } = useAuth()
	const [openDialog, setOpenDialog] = useState(false)
	const [expandComment, setExpandComment] = useState(true)
	const { content: postContent, createdAt: postCreatedAt, image: postImage, user: author, id: postId, likes, comments } = data
	const isLikePending = useSelector(state => state.like.pendingPostIds.includes(postId))
	const isOwner = useIsOwner(author.id)
	const dispatch = useDispatch()

	//Like
	const liked = isLiked(likes, user?.id)

	const likeToggleHandler = () => {
		const likeUserId = user?.id

		if(!likeUserId || !postId) return

		if(liked) dispatch(unlikePost({postId: postId, userId: likeUserId }));
		else dispatch(likePost({postId: postId, userId: likeUserId }))
		
		return
	}
	
	return (
		<Card>
			<CardHeader
				avatar={
					<Avatar sx={{ 
						bgcolor: red[500],
						width: 50,
						height: 50
					}} aria-label="recipe" alt={author?.name} src={author?.avatarUrl} />
				}
				action={
					isOwner?
					<IconButton aria-label="settings">
						<MoreVertIcon />
					</IconButton>
					: null
				}
				title={author?.name}
				subheader={fPostDate(postCreatedAt)}
				sx={{
					"& .MuiCardHeader-title": {
						fontWeight: "600",
						color: "primary.main",
						fontSize: "15px",
					}
				}}
			/>
			<CardContent>
				<Typography sx={{ whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{ postContent }</Typography>
			</CardContent>
			{postImage && (
				<>
					<CardActionArea
						onClick={() => setOpenDialog(true)}
					>
						<CardMedia
							component="img"
							image={postImage}
							alt=""
							sx={{
								marginInline: "auto",
								width: "auto",
								maxWidth: "100%",
								maxHeight: {xs: 250, sm: 450, md: 550, lg: 700},
								objectFit: "contain"
							}}
						/>
					</CardActionArea>
					<Dialog
						open={openDialog}
						onClose={() => setOpenDialog(false)}
					>
						<Box component="img" src={postImage} alt="" />
					</Dialog>
				</>
			) }
			<CardActions>
				<Stack direction="row" sx={{alignItems: "center"}}>
					<IconButton 
						aria-label={liked ? "Bỏ thích" : "Thích"}
						sx={{ color: liked ? "primary.light" : "action.active" }}
						onClick={() => likeToggleHandler()}
						loading={isLikePending}
					>
						<FavoriteIcon />
					</IconButton>
					<Typography
						variant="body2"
						sx={{color: liked? "primary.light" : "text.secondary"}}
					>{ likes?.length || 0 }</Typography>
				</Stack>
				<IconButton aria-label="Bình luận">
					<CommentIcon />
				</IconButton>
				<IconButton aria-label="Chia sẻ">
					<ShareIcon />
				</IconButton>
			</CardActions>
			<Collapse in={expandComment} timeout="auto" unmountOnExit>
				<CardContent>
					<Stack spacing={3}>
						<CommentList comments={comments}/>
						<CommentForm postId={postId}/>
					</Stack>
				</CardContent>
			</Collapse>
		</Card>
	)
}

export default PostCard
