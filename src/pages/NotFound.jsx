import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="page py-32">
    <p className="eyebrow">404</p>
    <h1 className="display mt-6 text-6xl md:text-8xl">This page doesn’t exist.</h1>
    <Link to="/" className="btn-primary mt-10">Back to home</Link>
  </section>
);

export default NotFound;
