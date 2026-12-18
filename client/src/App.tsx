import { useEffect, type FC } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';
import Landing from './components/Landing';
import Layout from './components/layouts/Layout';
import Homehub from './components/homes/Homehub';
import Walks from './components/walks/Walks';
import New from './components/walks/New';
import About from './components/homes/About';
import Contact from './components/homes/Contact';
import ContactForm from './components/homes/ContactForm';
import Gallery from './components/homes/Gallery';
import Login from './components/users/Login';
import SignUp from './components/users/SignUp';
import WalksMap from './components/homes/WalksMap';
import useUser from './hooks/useUser';
import Walk from './components/walks/Walk';
import EditWalk from './components/walks/EditWalk';
import Loader from './components/Loader';
import { useThemeStore } from './store/themeStore';

const App: FC = () => {
  const { data: user, isPending: authLoading, isLoading: isUserLoading, isError } = useUser();
  const theme = useThemeStore(state => state.theme);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    };

    const themeColour = document.querySelector('meta[name="theme-color"]');

    if (theme === 'light') {
      themeColour?.setAttribute("content", "#41533b");
    } else {
      themeColour?.setAttribute("content", "#1D281E");
    }
  }, [theme]);

  if (isUserLoading) return <Loader />;
  if (isError) return <div>Unable to connect to the server: {isError}</div>;

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route index element={ <Landing /> }/>
        <Route path='/' element={ <Layout /> } >
          <Route path='/homehub' element={ <Homehub /> } />
          <Route path='/walks' element={ <Walks /> } />
          <Route path='/walks/new' element={ authLoading ? <p>Checking authentication...</p>  : user ? <New /> : <Navigate to="/login" replace /> } />
          <Route path="/walks/:id" element={ <Walk /> } />
          <Route path="/walks/:id/edit" element={ <EditWalk /> } />
          <Route path='/walks-map' element={ <WalksMap /> } />
          <Route path='/about' element={ <About /> } />
          <Route path='/contact' element={ <Contact /> } />
          <Route path='/contactform' element={ authLoading ? <p>Checking authentication...</p>  : user ? <ContactForm /> : <Navigate to="/login" replace /> } />
          <Route path='/gallery' element={ <Gallery /> } />
          <Route path='/signup' element={ <SignUp /> } />
          <Route path='/login' element={ <Login /> } />
        </Route>
      </Routes>
    </>
  );
};

export default App;