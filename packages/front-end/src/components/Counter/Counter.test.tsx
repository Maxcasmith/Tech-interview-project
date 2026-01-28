import { Counter } from "./Counter";

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Counter', () => {
  it('Renders with default count of 0', () => {
    render(<Counter />)
    expect(screen.getByText('Counter: 0')).toBeInTheDocument();
  });

  it('increments count when increment button is clicked', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementBtn = screen.getByText('Increment')
    await user.click(incrementBtn)

    expect(screen.getByText('Counter: 1')).toBeInTheDocument()
  })

  it('decrements count when decrement button is clicked', async () => {
    const user = userEvent.setup()
    render(<Counter initialCount={1} />)

    const decrementButton = screen.getByText('Decrement')
    await user.click(decrementButton);

    expect(screen.getByText('Counter: 0')).toBeInTheDocument()
  })

  it('resets count when reset button is clicked', async () => {
    const user = userEvent.setup()
    render(<Counter initialCount={20} />)

    const resetButton = screen.getByText('Reset')
    await user.click(resetButton);

    expect(screen.getByText('Counter: 0')).toBeInTheDocument()
  })

});
