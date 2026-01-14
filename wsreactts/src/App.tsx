import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import Profil from './Components/Profil';
import { IinitialState } from './Redux/Reducer';
import { decrement, increment } from './Redux/Actions';

function App() {
  var name = "Kais"
  var age : number = 20
  const count = useSelector((state : IinitialState)=> state.count)
  const dispatch = useDispatch()
  return (
    <div>
      <h1>Workshop React Typescript</h1>
      <Profil name={name} age={age}/>
      <button onClick={()=> dispatch(decrement({bb : 9}))}>-</button>
      <span>{count}</span>
      <button onClick={()=> dispatch(increment(7))}>+</button>
    </div>
  );
}

export default App;
