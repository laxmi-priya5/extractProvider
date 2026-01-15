import { useContext } from "react";
import { CurrentUserContext } from "../contexts/CurrentUserContext";
import Panel from "./Panel";
import Greeting from "./Greeting";
import LoginForm from "./LoginForm";
export default function WelcomePanel() {
  const {currentUser} = useContext(CurrentUserContext);
  return (
    <Panel title="Welcome">
      {currentUser !== null ?
        <Greeting /> :
        <LoginForm />
      }
    </Panel>
  );
}