import {useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {readNotification} from '../../store/asyncThunk/notificationThunk.ts'
import {formatDateTime , readableDates} from '../../utils/format.ts'
import {studentNotice} from '../../utils/notificationText.ts'
import {fullName} from '../../utils/names.ts'
import {Badge} from '../common/Badge.tsx'
import {Button} from '../common/Button.tsx'
import type {NewsRowProps} from '../../interfaces/types.ts'

export function NewsRow({notification} : NewsRowProps){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const user = useSelector((state:RootState)=>state.auth.user);
    const notice = studentNotice(notification , fullName(user));
    const isNew = !notification.readAt;

    // opening it marks it read and follows its link
    function handleOpen(){
        if(isNew){
            dispatch(readNotification({id:notification.id , token}));
        }
        if(notice.link){
            navigate(notice.link);
        }
    }

    return(
        <div className={isNew ? 'row-card' : 'row-card row-card-plain'}>
            <div className="w-[76%] max-sm:w-[100%]">
                <p className="card-title wrap-anywhere">{notice.title} {isNew && <Badge label="New" icon="fa-solid fa-circle" variant="badge-mustard"></Badge>}</p>
                <p className="wrap-anywhere text-[color:inherit]">{readableDates(notice.body)}</p>
                <p className="small-text">{formatDateTime(notification.createdAt)}</p>
            </div>
            {(isNew || notice.link) && <Button label={notice.link ? notice.action : 'Mark as read'} variant="btn-quiet btn-small" onClick={handleOpen}></Button>}
        </div>
    )
}
