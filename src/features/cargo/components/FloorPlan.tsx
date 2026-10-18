import type {FloorPlanLayout, UldBooking} from '../types'
import styles from './FloorPlan.module.css'

interface FloorPlanProps {
    layout: FloorPlanLayout
    bookings: UldBooking[]
    selectedUldCode: string | null
    disabled: boolean
    onPositionClick: (position: string) => void
}

// deck the backend sends, nose to the left; each row has a right top and left bottom position.
export function FloorPlan({layout, bookings, selectedUldCode, disabled, onPositionClick}: FloorPlanProps) {
    // one utton per position;
    // called for every position code the layout lists
    function position(code: string) {
        const uld = bookings.find(booking => booking.position === code)
        const isSelected = uld !== undefined && uld.uldCode === selectedUldCode

        let stateClass = styles.empty
        if (isSelected) stateClass = styles.selected
        else if (uld) stateClass = styles.occupied

        return (
            <button
                key={code}
                type="button"
                className={`${styles.position} ${stateClass} ${code === layout.cargoDoor ? styles.door : ''}`}
                disabled={disabled}
                aria-pressed={isSelected}
                onClick={() => onPositionClick(code)}
                title={uld ? `${uld.uldCode} · ${uld.weight} ${uld.unit} → ${uld.destination}` : code}
            >
                <span className={styles.code}>{code}</span>
                {uld && <span className={styles.uld}>{uld.uldCode}</span>}
                {uld && <span className={styles.uld}>{uld.destination}</span>}
            </button>
        )
    }

    return (
        <div className={styles.scroll}>
            <div className={styles.deck}>
                <div className={styles.nose}>
                    {/*  747 nose (two stacked, then one); revisit if another aircraft type is added */}
                    <div className={styles.column}>{layout.nose.slice(0, 2).map(position)}</div>
                    {layout.nose.slice(2).map(position)}
                </div>
                {layout.rightSide.map((right, i) => (
                    <div key={right} className={styles.column}>
                        {position(right)}
                        {layout.leftSide[i] && position(layout.leftSide[i])}
                    </div>
                ))}
                {layout.tail.map(position)}
            </div>
            <ul className={styles.legend}>
                <li><span className={`${styles.swatch} ${styles.empty}`}/>Empty</li>
                <li><span className={`${styles.swatch} ${styles.occupied}`}/>Occupied</li>
                <li><span className={`${styles.swatch} ${styles.selected}`}/>Selected</li>
                <li><span className={`${styles.swatch} ${styles.empty} ${styles.door}`}/>Cargo door ({layout.cargoDoor})
                </li>
                <li>Right side on top, left side below</li>
            </ul>
        </div>
    )
}
