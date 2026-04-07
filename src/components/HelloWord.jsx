//import gambar dari assets
import heroGambar from '../assets/hero.png'

function HelloWorld() {
    // ini variabel javascirpt
    const nama = "Bahrul";
    const hobi = ["Coding", "Gaming", "Tidur"];

    return (
        <div>
            <h2>Halo {nama}!</h2> {/*panggil variabel pakai kurung kurawal*/}

            <p>Ini adalah component terpisah</p>
            {/* tambah gambar */}
            <img src={heroGambar} alt="Gambar Hero" />

            <h3>Hobi aku</h3>
            <ul>
                <li>{hobi[0]}</li>
                <li>{hobi[1]}</li>
            </ul>
        </div>
    )
}

export default HelloWorld

