import supabase from "@/lib/supabase";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

import Button from "@/components/ui/Button/Button";

function LogoutButton() {
  const navigate = useNavigate();

  const handleClick = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error(`Something went wrong`);
      return;
    }

    navigate("/login", { replace: true });
  };

  return (
    <Button onClick={handleClick} size="md" variant="link">
      Logout
    </Button>
  );
}

export default LogoutButton;
