import axios from 'axios';

import RaceModel from '@/models/RaceModel.ts';

export function useRaceService() {
  return {
    list(status = 'PENDING'): Promise<Array<RaceModel>> {
      return axios
        .get<Array<RaceModel>>('https://ponyracer.ninja-squad.com/api/races', {
          params: {
            status
          }
        })
        .then(({ data }) => data);
    }
  };
}
