

import PropTypes from 'prop-types';


const Card = ({card}) => {
    const{image,h1,p}=card;
    return (
        <div className="border rounded-lg drop-shadow-xl bg-white">
            <img className='w-full mb-2 rounded-lg h-3/5' src={image} />
            <div className="flex flex-col gap-3 m-4">
                <h1 className="font-bold">{h1}</h1>
                <p className="font-thin">{p}</p>
            </div>
            
        </div>
    );
};

export default Card;

Card.propTypes = {
    card: PropTypes.shape({
        image: PropTypes.string.isRequired,
        h1: PropTypes.string.isRequired,
        p: PropTypes.string.isRequired,
    }).isRequired,
};
