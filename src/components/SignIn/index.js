import { useState } from "react";
import useSigIn from "../../hooks/useSignIn";
import SignInContainer from "./SignInContainer";

const SignIn = () => {
  const [error, setError] = useState();
  const [signIn] = useSigIn();
  const onSubmit = async (values) => {
    const { username, password } = values;
    try {
      await signIn({ username, password });
    } catch (error) {
      setError(error.message);
      setTimeout(() => setError(undefined), 3000);
    }
  };
  //console.log(formik);
  return <SignInContainer onSubmit={onSubmit} error={error} />;
};

export default SignIn;
