function Home(params) {
    console.log('Home....')
    const nome = 'Luiz'


    return (
        <>
            <h1 style ={style}> Página Inicial</h1>
            <p>Democratizando a arte para a população brasileira</p>
            <p>Seja bem vindo, {nome}</p>


        </>


    )

}

const style = {
    textAlign: 'center',
    border: '0.4px solid white'}
    


export default Home