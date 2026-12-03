import { useQuery } from '@tanstack/react-query';
import { MOCK_WEATHER } from '@/data/mockPrototypeStore';
import { useActiveFarm } from '@/hooks/useFarm';

export interface WeatherData {
  current: {
    temp: number;
    feels_like: number;
    humidity: number;
    wind: number;
    weather: string;
    description: string;
    icon: string;
    city: string;
  };
  forecast: {
    date: string;
    temp: number;
    humidity: number;
    weather: string;
    icon: string;
    description: string;
    wind: number;
  }[];
  alerts: {
    type: string;
    severity: string;
    title_bn: string;
    message_bn: string;
  }[];
}

export function useWeather() {
  const { farm } = useActiveFarm();

  return useQuery<WeatherData>({
    queryKey: ['weather', farm?.id, farm?.district, farm?.upazila],
    queryFn: async () => ({
      ...MOCK_WEATHER,
      current: {
        ...MOCK_WEATHER.current,
        city: farm?.district || MOCK_WEATHER.current.city,
      },
    }),
    staleTime: 30 * 60 * 1000,
  });
}
