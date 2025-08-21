import { Draggable, Droppable,  } from '@hello-pangea/dnd'
import type { Dispatch, SetStateAction } from 'react'

import type { ITaskResponse } from '@/types/task.types'

import { FILTERS } from '../columns.data'
import { filterTasks } from '../filter-tasks'

import { ListAddRowInput } from './ListAddRowInput'
import { ListRow } from './ListRow'
import styles from './ListView.module.scss'

interface IListRowParent {
  value: string
  label: string
  items: ITaskResponse[] | undefined
  setItems: Dispatch<SetStateAction<ITaskResponse[] | undefined>>
}

export function ListRowParent({
  value,
  items,
  label,
  setItems
}: IListRowParent) {
  return (
    <Droppable droppableId={value}>
      {(providedDroppable) => {
        console.log('Droppable provided:', providedDroppable);
        
        return (
          <div ref={providedDroppable.innerRef} {...providedDroppable.droppableProps}>
            <div className={styles.colHeading}>
              <div className='w-full'>{label}</div>
            </div>

            {filterTasks(items, value)?.map((item, index) => {
              console.log('Draggable item:', item.id, typeof item.id);
              
              return (
                <Draggable
					draggableId={String(item.id)}
                	key={String(item.id)}
                  
                  index={index}
                >
                  {(providedDraggable) => {
                    console.log('Draggable provided:', providedDraggable);
                    
                    return (
                      <div
                        ref={providedDraggable.innerRef}
                        {...providedDraggable.draggableProps}
                        {...providedDraggable.dragHandleProps}
                      >
                        <ListRow item={item} setItems={setItems} />
                      </div>
                    );
                  }}
                </Draggable>
              );
            })}

            {providedDroppable.placeholder}

            {value !== 'completed' && !items?.some(item => !item.id) && (
              <ListAddRowInput
                setItems={setItems}
                filterDate={FILTERS[value] ? FILTERS[value].format() : undefined}
              />
            )}
          </div>
        );
      }}
    </Droppable>
  )
}
