import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { signIn } from "../Service/apiAuth";
import toast from "react-hot-toast";

export function useSignIn() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signIn,
    onSuccess: (user) => {
      queryClient.setQueryData(["user"], user.user);
      navigate("/feed", { replace: true });
    },
    onError: () => {
      toast.error("Email or Password is incorrect");
    },
  });
}
