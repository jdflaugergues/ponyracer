import PonyModel from '@/models/PonyModel.ts';

interface RaceModel {
  id: number;
  name: string;
  ponies: Array<PonyModel>;
  startInstant: string;
}

export default RaceModel;
