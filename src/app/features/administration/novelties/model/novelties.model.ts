import { NoveltyComponentKey } from "../../../configuration/professor-preload/model/novelties.model";

export type OtrosiComponentKey =
  | 'otrosi-change-value'
  | 'otrosi-change-date'
  | 'otrosi-change-subject';

export type AdministrationComponentKey =
  | NoveltyComponentKey
  | OtrosiComponentKey;

export type NoveltyAction =
  | 'ACTUALIZAR'
  | 'ELIMINAR'
  | 'GUARDAR';

export interface NoveltyItem {
  id: number;
  tipo: string;
  descripcion: string;
  accion: NoveltyAction | string;
  componente: AdministrationComponentKey | null;
  forPlanta: '1' | '0' | string | null;
  forOtrosi: '1' | '0' | string | null;
}

export interface NoveltyFormData {
  tipo: string;
  descripcion: string;
  accion: NoveltyAction;
  componente: AdministrationComponentKey | null;
  forPlanta: '1' | '0';
  forOtrosi: '1' | '0';
}

export interface DeleteBulkNoveltiesRequest {
  ids: number[];
}

export const NOVELTY_ACTION_OPTIONS = [
  {
    value: 'ACTUALIZAR',
    label: 'Actualizar',
  },
  {
    value: 'ELIMINAR',
    label: 'Eliminar',
  },
  {
    value: 'GUARDAR',
    label: 'Guardar',
  },
];

export interface NoveltyComponentOption {
  value: AdministrationComponentKey;
  label: string;
}

export const NOVELTY_COMPONENT_OPTIONS: NoveltyComponentOption[] = [
  {
    value: 'asign-name-nn',
    label: 'Asignar nombre a NN',
  },
  {
    value: 'update-contract-value',
    label: 'Actualizar valor de contrato',
  },
  {
    value: 'change-professor',
    label: 'Cambio de docente',
  },
  {
    value: 'change-contract-modality',
    label: 'Cambio de modalidad de contrato',
  },
  {
    value: 'change-direct-activities',
    label: 'Cambio en actividades directas',
  },
  {
    value: 'change-project-activities',
    label: 'Cambio en actividades indirectas y proyectos',
  },
];

export const OTROSI_COMPONENT_OPTIONS: NoveltyComponentOption[] = [
  {
    value: 'otrosi-change-value',
    label: 'Otrosí cambio de valores',
  },
  {
    value: 'otrosi-change-date',
    label: 'Otrosí cambio de fecha',
  },
  {
    value: 'otrosi-change-subject',
    label: 'Otrosí cambio de asignatura',
  },
]