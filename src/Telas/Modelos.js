import React, { useEffect, useState } from "react";
import ListaImpressoes from "./Componentes/Modelos/ListaImpressoes";
import useImpressaoStore from "../store/useImpressaoStore";
import MenuLateral from "./Componentes/Globais/MenuLateral";

export default function Modelos({ navigation, route }) {
    const impressoes = useImpressaoStore((state) => state.impressoes);
    const carregarImpressoes = useImpressaoStore((state) => state.carregarImpressoes);
    const logins = useImpressaoStore((state) => state.logins);
    const carregarLogins = useImpressaoStore((state) => state.carregarLogins);
    const PuxaMenu = useImpressaoStore((state) => state.PuxaMenu)



    useEffect(() => {
        carregarImpressoes();
        carregarLogins();
    }, [carregarImpressoes, carregarLogins]);

    return <>
                
    
             <ListaImpressoes impressoes={impressoes} logins={logins} navigation={navigation} />
             <PuxaMenu/>
        
    </>
}