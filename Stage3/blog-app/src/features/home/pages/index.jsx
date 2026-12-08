import { Layout } from '../../../shared/components/Layout';
import { useGlobalStore } from '../../../shared/store/global/useGlobalStore';
import { useUserStore } from '../../../shared/store/user';
import { useShallow } from 'zustand/react/shallow';
import { Counter } from '../components/Counter';
import { PropertyCard } from '../../../shared/components/PropertyCard';

const HomePage = () => {
  const { toggleTheme, theme, blogs } = useGlobalStore();

  const {
    blogs: blogsData,
    count,
    inc,
  } = useUserStore(
    useShallow((state) => ({
      blogs: state.blogs,
      count: state.count,
      inc: state.inc,
    })),
  );
  // const value = useGlobalStore();

  console.log('blogs', blogs);

  // const { data, loading, error } = useGetData(getBlogs);

  const isDark = theme === 'dark';

  console.log('count', count);
  console.log('blogsData', blogsData);

  return (
    <Layout title="Home">
      <div
        style={{
          background: isDark ? '#1e1e1e' : '#ffffff',
          color: isDark ? '#ffffff' : '#1e1e1e',
          padding: 20,
        }}>
        <h1>Home Page</h1>
        <p>Blog app-a xoş gəlmisiniz!</p>

        <p>Hazırkı tema: {theme}</p>
        <button onClick={toggleTheme}>
          {isDark ? 'Light mode' : 'Dark mode'}
        </button>

        <button onClick={inc}>{count}</button>

        <Counter />

        <div className="mt-6">
          <PropertyCard
            image="https://images.unsplash.com/photo-1570797197190-8e003a00c846?auto=format&fit=crop&w=968&q=80"
            title="Beautiful Home in the countryside"
            badge="New"
            beds={3}
            baths={2}
            price="$1,900.00"
            period="wk"
            rating={4}
            reviews={34}
          />
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
