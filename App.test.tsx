import { fireEvent, render, screen } from '@testing-library/react-native';

import App from './App';

describe('App', () => {
  it('adds, completes and deletes a task', async () => {
    await render(<App />);
    expect(screen.getByText('0 left to do')).toBeTruthy();

    await fireEvent.changeText(screen.getByLabelText('New task'), 'Water the plants');
    await fireEvent.press(screen.getByText('Add'));
    expect(screen.getByText('Water the plants')).toBeTruthy();
    expect(screen.getByText('1 left to do')).toBeTruthy();

    await fireEvent.press(screen.getByRole('checkbox'));
    expect(screen.getByText('0 left to do')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Delete Water the plants'));
    expect(screen.queryByText('Water the plants')).toBeNull();
  });
});
