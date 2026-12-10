import Banner from '../components/Banner';
import Curiosidade from '../components/Curiosidades';
import Produtos from '../components/Produtos';
import '../App.css';

function Home() {
    return (
        <>
            <Banner />
            <Curiosidade />
            <Produtos />
        </>
    );
}

export default Home;