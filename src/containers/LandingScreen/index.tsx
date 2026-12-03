import classNames from 'classnames';
import React from 'react';

// Components
import AuthCtas from './AuthCtas';
import FeaturePanel from './FeaturePanel';
import LandingFooter from './LandingFooter';
import LandingHeader from './LandingHeader';
import Steps from './Steps';

// Assets
import phoneImage from '@/assets/images/iphone-portrait.webp';

// Styles
import styles from './styles.module.css';

interface Props extends React.ComponentProps<'div'> {}

const LandingScreen: React.FunctionComponent<Props> = ({ className, ...props }) => {
    const classes = classNames(styles.root, className);
    const finalSectionClasses = classNames(styles.section, styles.band);

    return (
        <div {...props} className={classes}>
            <LandingHeader />
            <main>
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <div className={styles.heroGrid}>
                            <div className={styles.heroCopy}>
                                <p className={styles.eyebrow}>For the plants on your windowsill</p>
                                <h1 className={styles.title}>Know what each plant needs today</h1>
                                <p className={styles.lede}>
                                    Photograph a plant to identify it, then get watering, fertilising and repotting dates that follow the seasons.
                                </p>
                                <AuthCtas className={styles.ctas} />
                            </div>
                            <img src={phoneImage.src} alt="" width={phoneImage.width} height={phoneImage.height} className={styles.heroImage} />
                        </div>
                    </div>
                </section>
                <FeaturePanel />
                <Steps />
                <section className={finalSectionClasses} aria-labelledby="start-h">
                    <div className={styles.container}>
                        <div className={styles.finalInner}>
                            <h2 id="start-h" className={styles.heading}>Start with one plant</h2>
                            <p className={styles.finalText}>Add the plant nearest the window and Sprout will tell you what it needs today.</p>
                            <AuthCtas className={styles.ctas} />
                        </div>
                    </div>
                </section>
            </main>
            <LandingFooter />
        </div>
    );
};

export default LandingScreen;
