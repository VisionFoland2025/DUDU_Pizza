import { Pizza } from '../App'

const initialState: Array<Pizza> = []

export type GetPizza = ReturnType<typeof GetPizzaAC>
export type ActionType = GetPizza

export const pizzaReducer = (
	pizza: Array<Pizza> = initialState,
	action: ActionType
): Array<Pizza> => {
	switch (action.type) {
		case 'get_pizza':
			return pizza
		default:
			return pizza
	}
}

export const GetPizzaAC = (id: string) =>
	({
		type: 'get_pizza',
		payload: { id },
	} as const)
