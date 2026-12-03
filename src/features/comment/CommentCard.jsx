import { Avatar, Box, Stack, Typography } from "@mui/material"

function CommentCard() {
	return (
		<Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
			<Avatar alt="Bình Lê" src="https://i.pravatar.cc/150?u=binh" />

			<Box
				sx={{
					bgcolor: "action.hover",
					borderRadius: 2,
					px: 2,
					py: 1,
					minWidth: 0,
					flex: 1
				}}
			>
				<Stack
					direction={{ xs: "column", sm: "row" }}
					spacing={{ xs: 0, sm: 1 }}
					sx={{ alignItems: { xs: "flex-start", sm: "baseline" } }}
				>
					<Typography variant="subtitle2" sx={{
						fontWeight: "600",
						color: "primary.main",
						fontSize: "15px",
					}}>Bình Lê</Typography>
					<Typography variant="caption" sx={{ color: "text.secondary" }}>
						5 phút trước
					</Typography>
				</Stack>

				<Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
					Đây là nội dung bình luận mẫu để kiểm tra giao diện bubble.
				</Typography>
			</Box>
		</Stack>
	)
}

export default CommentCard