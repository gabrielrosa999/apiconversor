import { Injectable } from '@nestjs/common';

@Injectable()
export class ConversorService {
    //Comprimento
    metrosParaKm(valor:number){
        return valor/1000;        
    }
    metrosParaMl(valor:number){
        return valor/1.6;
    }

    metrosParaPes(valor:number){
        return valor*3.280;
    }
    //Massa
     quilosParaGramas(valor: number) {
        return valor * 1000;
    }

    quilosParaLibras(valor: number) {
        return valor * 2.20462;
    }

    quilosParaOncas(valor: number) {
        return valor * 35.2;
    }
    //Area
    
}
