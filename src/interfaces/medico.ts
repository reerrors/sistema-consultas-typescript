import type especialidade = require("../types/especialidade");

export interface Medico {
    id: number;
    nome: string;
    crm: string;
    especialidade: especialidade.Especialidade;
    ativo: boolean;
}