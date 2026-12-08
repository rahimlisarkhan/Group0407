import { useDispatch, useSelector } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
} from '../../../../shared/redux/basket';
import styles from './Counter.module.css';
import { Box } from '../../../../shared/components/Box';

export const Counter = () => {
  const { value } = useSelector((state) => state.basket);

  const dispatch = useDispatch();

  const handleInc = () => {
    dispatch(increment());
  };

  const handleDec = () => {
    dispatch(decrement());
  };

  const handleIncByAmount = () => {
    dispatch(incrementByAmount(5));
  };

  return (
    <div className={styles.counter}>
      <h1 className="text-3xl font-bold underline bg-teal-300 border-2 border-teal-800 ">
        Hello world!
      </h1>
      <Box align="center" bordered bg="teal" size="lg">
        <h3 className={styles.title}>Counter</h3>
        <p className={styles.value}>{value}</p>
      </Box>

      <div className={styles.actions}>
        <button onClick={handleDec}>-1</button>
        <button onClick={handleInc}>+1</button>
        <button onClick={handleIncByAmount}>+5</button>
      </div>
    </div>
  );
};
