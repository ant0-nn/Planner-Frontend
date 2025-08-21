import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

import type { ITimeBlockResponse } from '@/types/time-block.types'
import { timeBlockService } from '@/services/time-block.service'


export const useTimeBlocks = () => {
	const { data, isLoading } = useQuery({
		queryKey: ['time-blocks'],
		queryFn: () => timeBlockService.getTimeBlocks()
	})
	console.log(data);
	
	const [items, setItems] = useState<ITimeBlockResponse[] | undefined>(
		data
	)

	useEffect(() => {
		setItems(data)
	}, [data])

	return { items, setItems, isLoading }
}
