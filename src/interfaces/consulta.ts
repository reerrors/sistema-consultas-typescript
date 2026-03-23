import type paciente = require("../types/paciente");
import type statusConsulta = require("../types/statusConsulta");
import type medico = require("./medico");

export interface Consulta {
    id: number;
    medico: medico.Medico;
    paciente: paciente.Paciente;
    data: Date;
    valor: number;
    status: statusConsulta.StatusConsulta;
    observacoes?: string;
}