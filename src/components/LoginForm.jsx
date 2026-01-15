import React,{useContext , useState} from 'react'
import { CurrentUserContext } from '../contexts/CurrentUserContext';
import Button from './Button';
const LoginFrom = () => {
 const {setCurrentUser} = useContext(CurrentUserContext);
 const [firstName, setFirstName] = useState('');
 const [lastName, setLastName] = useState('');
 const canLogin = firstName !== '' && lastName !== '';
  return (
    <div>
      <label>
        First name{': '}
        <input
          required
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
        />
      </label>
      <br/>
      <label>
        Last name{': '}
        <input
        required
          value={lastName}
          onChange={e => setLastName(e.target.value)}
        />
      </label>
      {/* Button component */}
      <Button
        disabled={!canLogin}
        onClick={() => {
          setCurrentUser({
            name: firstName + ' ' + lastName
          });
        }}
      >
        Log in
      </Button>
      <br/>
      {!canLogin && <i>Fill in both fields.</i>}
    </div>
  )
}

export default LoginFrom