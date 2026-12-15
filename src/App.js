import { useState } from 'react';
import StarRating from './StarRating';

function Test() {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <div>
      <StarRating onSetMovieRating={setMovieRating} />
      <p>the movie rated was {movieRating}</p>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <StarRating
        maxRating={10}
        color="green"
        className="test"
        defaultRating={5}
      />
      <StarRating
        messages={['Terriable', 'Bad', 'Okey', 'Good', 'Amazing']}
        defaultRating={3}
      />
      <StarRating maxRating={3} defaultRating={0} />
      <Test />
    </div>
  );
}
