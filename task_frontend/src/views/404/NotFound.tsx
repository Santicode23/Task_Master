import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <>
            <h1 className=" font-black text-center text-4xl text-white">Pagina No Encontrada</h1>
            <p className=" mt-10 text-center text-white">
                Quiza quieras volver a {' '}
                <Link className=" text-blue-500" to={'/'}>Proyectos</Link>
            </p>
        </>
    )
}