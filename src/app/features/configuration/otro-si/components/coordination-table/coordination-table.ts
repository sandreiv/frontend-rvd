import {
  ChangeDetectionStrategy,
  Component,
  computed,
  EventEmitter,
  input,
  model,
  Output,
} from '@angular/core';
import { Button } from '../../../../../shared/ui/button/button';
import { DataTable } from '../../../../../shared/ui/data-table/data-table';
import {
  DataTableColumn,
  DataTableToolbarActionEvent,
} from '../../../../../shared/ui/data-table/table.types';
import { CoordinationItem, isAvalDesarrolloCarga } from '../../model/coordination.model';

@Component({
  selector: 'app-otro-si-coordination-table',
  imports: [Button, DataTable],
  templateUrl: './coordination-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoordinationTable {
  coordinations = input<CoordinationItem[]>([]);
  emptyMessage = input('No hay coordinaciones para mostrar.');
  selectedCoordinationIds = model<string[]>([]);
  isLoading = input(false);

  @Output() refreshCoordination = new EventEmitter<void>();
  @Output() openOtroSi = new EventEmitter<CoordinationItem>();

  readonly rowIdentity = (row: CoordinationItem): string => String(row.id);

  readonly columns = computed<DataTableColumn<CoordinationItem>[]>(() => {
    const columns: DataTableColumn<CoordinationItem>[] = [
      {
        id: 'unidadRegional',
        header: 'Unidad',
        cell: (row) => row.unidadRegional || '-',
        formatAsSentence: true,
      },
      {
        id: 'unidadArea',
        header: 'Facultad',
        cell: (row) => row.unidadArea || '-',
        formatAsSentence: true,
      },
      {
        id: 'descripcion',
        header: 'Coordinación',
        cell: (row) => row.descripcion || row.nombre || '-',
        formatAsSentence: true,
      },
      {
        id: 'esAcademica',
        header: 'Es académica',
        cell: (row) => row.esAcademica || '-',
      },
      {
        id: 'metodologia',
        header: 'Metodología',
        cell: (row) => row.metodologia || '-',
        formatAsSentence: true,
      },
      {
        id: 'modalidad',
        header: 'Modalidad',
        cell: (row) => row.modalidad || '-',
        formatAsSentence: true,
      },
      {
        id: 'periodoUniversidad',
        header: 'Periodo universidad',
        cell: (row) => row.periodoUniversidad || '-',
      },
    ]

      columns.push(
        {
          id: 'nivelEducativo',
          header: 'Nivel educativo',
          cell: (row) => row.nivelEducativo || '-',
          formatAsSentence: true,
        },
        {
          id: 'estadoCarga',
          header: 'Estado carga',
          cell: (row) => row.estadoCarga || '-',
          formatAsSentence: true,
        },
      );

    return columns;
  })

  onToolbarAction(event: DataTableToolbarActionEvent<CoordinationItem>): void {
    if (event.actionId === 'refresh') {
      this.refreshCoordination.emit();
    }
  }

  onSelectedCoordinationIdsChange(keys: Array<string | number>): void {
    const nextKeys = keys.length
      ? [String(keys[keys.length - 1])]
      : [];

    this.selectedCoordinationIds.set(nextKeys);
  }

  readonly selectedCoordination = computed(() =>
    this.coordinations().find(
      (item) => String(item.id) === this.selectedCoordinationIds()[0],
    ),
  );

  readonly canOpenOtroSi = computed(() => {
    const row = this.selectedCoordination();

    return !this.isLoading() &&
      !!row &&
      isAvalDesarrolloCarga(row.estadoCarga);
  });

  onOpenOtroSi(): void {
    const row = this.selectedCoordination();

    if (row && this.canOpenOtroSi()) {
      this.openOtroSi.emit(row);
    }
  }
}
