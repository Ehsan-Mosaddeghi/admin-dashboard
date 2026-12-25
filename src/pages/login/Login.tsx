import toast from "react-hot-toast";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Navigate, useNavigate } from "react-router";

import supabase from "@/lib/supabase";
import { useAuthStore } from "@/stores/authStore";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";
import styles from "./Login.module.scss";

type FormValues = {
  email: string;
  password: string;
};

function Login() {
  const navigate = useNavigate();
  const session = useAuthStore((state) => state.session);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { email: "", password: "" },
  });

  if (session) return <Navigate to="/" replace />;

  const onSubmit: SubmitHandler<FormValues> = async ({ email, password }) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error(
        error.code === "invalid_credentials"
          ? "Email or password is wrong"
          : "Something went wrong. Please try again",
      );
      return;
    }

    toast.success("Welcome back! You're now logged in.");
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className={styles.login}>
      <section className={styles.login__brand}>
        <p className={styles.login__logo}>Admin Dashboard</p>
        <div>
          <h2 className={`u-margin-bottom-sm ${styles.brand__heading}`}>
            Your shop, behind the counter.
          </h2>
          <p className={`${styles.brand__paragraph}`}>
            Manage products, orders and customers in one place.
          </p>
        </div>
      </section>

      <section className={styles.login__box}>
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className={styles.login__form}
        >
          <div className="u-margin-bottom-md">
            <h1 className="heading-primary">Log in</h1>
            <p className="paragraph">Use your admin account to continue.</p>
          </div>
          <Input
            type="email"
            label="Email"
            placeholder="test@gmail.com"
            id="email"
            className="u-margin-bottom-sm"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email",
              },
            })}
            error={errors.email?.message}
          />
          <Input
            type="password"
            label="Password"
            placeholder="Your password"
            id="password"
            className="u-margin-bottom-sm"
            {...register("password", {
              required: "Password is required",
            })}
            error={errors.password?.message}
          />
          <Button
            type="submit"
            variant="secondary"
            size="md"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Log in"}
          </Button>
        </form>
      </section>
    </div>
  );
}

export default Login;
