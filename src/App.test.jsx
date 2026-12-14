import { render, screen } from '@testing-library/react';
import App from './App';

// jsdom has no canvas implementation, so stub the Chart.js component.
vi.mock('react-chartjs-2', () => ({
  Scatter: () => <canvas data-testid="scatter" />,
}));

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() =>
      Promise.resolve(
        new Response('Manufacturer,Weight,MPG\nhonda,2000,30\nbmw,3000,25\n')
      )
    )
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('renders both charts from the CSV data', async () => {
  render(<App />);
  expect(screen.getByText('Chart JS')).toBeInTheDocument();
  expect(screen.getByText('D3 Chart')).toBeInTheDocument();
  expect(await screen.findByText('loaded cars 2')).toBeInTheDocument();
});
