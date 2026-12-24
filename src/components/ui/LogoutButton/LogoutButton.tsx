import supabase from "@/lib/supabase";
import { useNavigate } from "react-router";

import Button from "@/components/ui/Button/Button";

function LogoutButton() {
  const navigate = useNavigate();

  const handleClick = async () => {
    const { error } = await supabase.auth.signOut();

    navigate("/login", { replace: true });
  };

  return (
    <Button onClick={handleClick} size="md" variant="link">
      Logout
    </Button>
  );
}

export default LogoutButton;
