export const isLiked = (likeData= [], userId) => {
	if (userId == null) return false

	return likeData.some((like) => String(like.userId) === String(userId))
}