import React, { useEffect, useState } from "react";
import ListaImpressoes from "./Componentes/Modelos/ListaImpressoes";

import { ScrollView } from "react-native";

export default function Modelos({carregarImpressoes, carregarLogins, adicionarImpressoes, navigation}){
    const [impressoes, setImpressoes] = useState([])
    const [logins, setLogins] = useState([])

    useEffect(() => {
        carregarImpressoes(setImpressoes);
        carregarLogins(setLogins);
    }, []);

    return<>
        <ListaImpressoes 
        impressoes={impressoes}
        logins={logins}
        adicionarImpressoes={adicionarImpressoes}
        navigation={navigation}
        />
    </>
}