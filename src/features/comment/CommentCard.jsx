import { useId, useState } from "react"
import {
	Avatar, Box, IconButton, lighten, ListItemIcon, ListItemText,
	Menu, MenuItem, Stack, Typography,
} from "@mui/material"
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteIcon from '@mui/icons-material/Delete';
import { fPostDate } from "../../utils/formatTime"
import useIsOwner from "../../hooks/useIsOwner"

function CommentCard({ comment }) {
	const [anchorEl, setAnchorEl] = useState(null)
	const menuId = useId()
	const isOwner = useIsOwner(comment?.user?.id)

	if (!comment) return null

	const { user, content, createdAt } = comment
	const { avatarUrl, name } = user ?? {}

	const openMenu = (event) => setAnchorEl(event.currentTarget)
	const closeMenu = () => setAnchorEl(null)

	const deleteHandler = () => {
		closeMenu()
		alert(`Xoá bình luận ${comment.id}`)
	}

	return (
		<Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
			<Avatar alt={name} src={avatarUrl} />

			<Box
				sx={theme => ({
					bgcolor: isOwner?lighten(theme.palette.primary.main, 0.9):"action.hover",
					borderRadius: 2,
					px: 2,
					py: 1,
					minWidth: 0,
					flex: 1,
				})}
			>
				<Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
					<Stack
						direction={{ xs: "column", sm: "row" }}
						spacing={{ xs: 0, sm: 1 }}
						sx={{ alignItems: { xs: "flex-start", sm: "baseline" }, minWidth: 0 }}
					>
						<Typography
							variant="subtitle2"
							sx={{ fontWeight: "600", color: "primary.main", fontSize: "15px" }}
						>
							{name}
						</Typography>
						<Typography variant="caption" sx={{ color: "text.secondary" }}>
							{fPostDate(createdAt)}
						</Typography>
					</Stack>

					{isOwner && (
						<>
							<IconButton
								size="small"
								aria-label="Tùy chọn bình luận"
								aria-controls={anchorEl ? menuId : undefined}
								aria-haspopup="true"
								onClick={openMenu}
								sx={{ mt: -0.5, mr: -1, flexShrink: 0 }}
							>
								<MoreVertIcon fontSize="small" />
							</IconButton>

							<Menu
								id={menuId}
								anchorEl={anchorEl}
								open={Boolean(anchorEl)}
								onClose={closeMenu}
								anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
								transformOrigin={{ vertical: "top", horizontal: "right" }}
							>
								<MenuItem onClick={deleteHandler} sx={{ color: "error.main" }}>
									<ListItemIcon sx={{ color: "inherit" }}>
										<DeleteIcon fontSize="small" />
									</ListItemIcon>
									<ListItemText>Xóa bình luận</ListItemText>
								</MenuItem>
							</Menu>
						</>
					)}
				</Stack>

				<Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
					{content}
				</Typography>
			</Box>
		</Stack>
	)
	}

	export default CommentCard