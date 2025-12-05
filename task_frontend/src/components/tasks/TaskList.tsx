import { Task } from "@/types/index"
import TaskCard from "./TaskCard"
import { statusTranslations } from "@/locales/es"

type TaskListProps = {
    tasks: Task[]
    canEdit: boolean
}

type GroupedTask = {
    [key: string]: Task[]
}

const initialStatusGroups: GroupedTask = {
    Pendiente: [],
    Enespera: [],
    Encurso: [],
    BajoRevision: [],
    Completada: [],
}

const statusStyles : {[key: string] : string} = {
    Pendiente: 'border-t-red-500',
    Enespera: 'border-t-amber-600',
    Encurso: 'border-t-sky-500',
    BajoRevision: 'border-t-yellow-300',
    Completada: 'border-t-green-500',
}

export default function TaskList({ tasks, canEdit }: TaskListProps) {
    const groupedTasks = tasks.reduce((acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.status]: currentGroup };
    }, initialStatusGroups);

    return (
        <>
            <h2 className="text-5xl font-black my-10">Tareas</h2>

            <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
                {Object.entries(groupedTasks).map(([status, tasks]) => (
                    <div key={status} className='min-w-[300px] 2xl:min-w-0 2xl:w-1/5'>
                        <h3 className={` capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 dark:bg-gray-800 ${statusStyles[status]}`}>{statusTranslations[status]}</h3>
                        <ul className='mt-5 space-y-5'>
                            {tasks.length === 0 ? (
                                <li className="text-white-500 text-center pt-3">No Hay tareas</li>
                            ) : (
                                tasks.map(task => <TaskCard key={task._id} task={task} canEdit={canEdit} />)
                            )}
                        </ul>
                    </div>
                ))}
            </div>

        </>
    )
}