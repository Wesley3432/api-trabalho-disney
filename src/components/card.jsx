import s from './card.module.css'

export const Card = ({imageUrl, name, tvShows, parkAttractions, allies, enemies, videoGames, shortFilms}) => {
    return(
        <div className={s.cardBackground}>
            <img className={s.cardImage} src={imageUrl} alt={name}/>
            <h2 className={s.cardTitle}>{name}</h2>
            <p className={s.cardText}>{tvShows}</p>
            <p className={s.cardText}>{parkAttractions}</p>
            <p className={s.cardText}>{allies}</p>
            <p className={s.cardText}>{enemies}</p>
            <p className={s.cardText}>{videoGames}</p>
            <p className={s.cardText}>{shortFilms}</p>
        </div>
    )
}