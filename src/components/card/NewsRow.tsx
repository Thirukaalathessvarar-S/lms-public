import {useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {readNotification} from '../../store/asyncThunk/notificationThunk.ts'
import {formatDateTime , readableDates} from '../../utils/format.ts'
import {Badge} from '../common/Badge.tsx'
import {Button} from '../common/Button.tsx'
import type {NewsRowProps} from '../../interfaces/types.ts'

export function NewsRow({notification} : NewsRowProps){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const isNew = !notification.readAt;

    // opening it marks it read and follows its link
    function handleOpen(){
        if(isNew){
            dispatch(readNotification({id:notification.id , token}));
        }
        if(notification.link){
            navigate(notification.link);
        }
    }

    return(
        <div className={isNew ? 'row-card' : 'row-card row-card-plain'}>
            <div className="w-[76%] max-sm:w-[100%]">
                <p className="card-title wrap-anywhere">{notification.title} {isNew && <Badge label="New" icon="fa-solid fa-circle" variant="badge-mustard"></Badge>}</p>
                <p className="wrap-anywhere text-[color:inherit]">{readableDates(notification.body)}</p>
                <p className="small-text">{formatDateTime(notification.createdAt)}</p>
            </div>
            {(isNew || notification.link) && <Button label={notification.link ? 'Open' : 'Mark as read'} variant="btn-quiet btn-small" onClick={handleOpen}></Button>}
        </div>
    )
}
