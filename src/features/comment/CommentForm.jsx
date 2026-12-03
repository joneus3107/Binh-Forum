import { IconButton, Stack } from "@mui/material"
import { FormProvider, FTextField } from "../../components/form"
import SendIcon from '@mui/icons-material/Send';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup"
import { REQUIRED_MSG } from "../../constants/inputs";

const commentSchema = Yup.object({
	content: Yup.string().trim().required(REQUIRED_MSG)
})

const defaultValues = {
	content: ""
}

function CommentForm({ postId }) {

	const methods = useForm({
		resolver: yupResolver(commentSchema),
		defaultValues
	})

	const {
		handleSubmit,
		watch,
		reset,
		formState: {isSubmitting}
	} = methods

	const content = watch("content")
	const isEmpty = !content?.trim()

	const onSubmit = ({ content }) => {
		alert(`${postId}-comment: ${content}`)
		reset()
	}

	return (
		<FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
			<Stack spacing={1} direction="row" sx={{ alignItems: 'center' }}>
				<FTextField 
					name="content" 
					fullWidth
					multiline
					rows={2}
					placeholder="..."
				/>
				<IconButton 
					type="submit" 
					color="primary"
					loading={isSubmitting} 
					disabled={isEmpty || isSubmitting}
					sx={{ width: "56px", height: "56px" }}>
					<SendIcon/>
				</IconButton>
			</Stack>
		</FormProvider>
	)
}

export default CommentForm