import AvailabilityLayout from '@/components/layouts/AvailabilityLayout/AvailabilityLayout';
import { FRACTIONAL_SITE_URL, generateMetadataFractional } from '@/utils/generic'

const METADATA_AVAILABILITY = {
  title: "Matias Perrone - Availability",
  ogtitle: "Matias Perrone - Availability",
  description: "Matias Perrone - Availability",
  keywords: "Matias Perrone, availability, software architect, senior full-stack developer, web applications, development teams, technical guidance, startups, established companies",
  canonical: FRACTIONAL_SITE_URL + "/availability",
}

export const generateMetadata = () => generateMetadataFractional(METADATA_AVAILABILITY)

export default AvailabilityLayout;
